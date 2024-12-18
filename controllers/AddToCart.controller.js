const AddTocart = require("../models/AddTocart.model");

exports.addProductInCart = async (req, res) => {
  try {
    const products = req.body.products;
    // console.log(products, "products");

    const userId = req.userData.userid._id;
    console.log(userId, "userId");
    if (!userId) {
      return res.status(204).json({
        errorcode: 2,
        status: false,
        message: "User Not Found",
        data: null,
      });
    }

    const existingCart = await AddTocart.findOne({ user: userId });

    if (existingCart) {
      for (const product of products) {
        const { bullId, quantity, offer } = product;
        const existingProductIndex = existingCart.products.findIndex((prod) => prod.bullId.equals(bullId));
        if (existingProductIndex !== -1) {
          // If product exists, update the quantity
          existingCart.products[existingProductIndex].quantity = quantity;
        } else {
          // If product doesn't exist, add it to the cart
          existingCart.products.push({ bullId, offer, quantity });
        }
      }
      await existingCart.save();
      return res.status(200).json({
        errorcode: 0,
        status: true,
        message: "Product added to cart successfully",
        data: existingCart,
      });
    } else {
      // If cart doesn't exist for user, create a new one
      const newCart = new AddTocart({
        user: userId,
        products,
      });
      await newCart.save();
      // const newCartData = await AddTocart.findOne({ _id: newCart._id }).populate("products.bullId").execPopulate();
   

      // console.log(populatedCart, "newCart");
      return res.status(201).json({
        errorcode: 0,
        status: true,
        message: "Products added to cart successfully",
        data: newCart,
      });
    }
  } catch (error) {
    console.log("error", error.message);
    return res.status(500).json({
      errorcode: 5,
      status: false,
      message: "Internal server error",
      data: error,
    });
  }
};

exports.getCartByUser = async (req, res) => {
  try {
    const userId = req.params.userid;

    if (!userId) {
      return res.status(400).json({
        errorcode: 1,
        status: false,
        message: "User ID is missing in the request params",
        data: null,
      });
    }

    const cartData = await AddTocart.findOne({ user: userId })
      .populate({
        path: "products.bullId",
        model: "Bull",
        select: " price image description number name price  deliveryTime",
      })
      .populate({
        path: "products.offer",
        model: "Offer",
        select: "discount PackQuantity",
      })

      .sort({ created_ts: -1 });

    if (!cartData) {
      return res.status(200).json({
        errorcode: 2,
        status: false,
        message: "Cart data not found for the specified user ID",
        data: null,
      });
    }

    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "Get cart products by user ID successfully",
      data: cartData,
    });
  } catch (error) {
    console.error("Error:", error.message);
    return res.status(500).json({
      errorcode: 5,
      status: false,
      message: "Internal Server Error",
      data: null,
    });
  }
};

exports.removeBullFromCart = async (req, res) => {
  try {
    const { id } = req.params;
    console.log({ id });

    if (!id)
      return res.status(403).json({
        errorcode: 2,
        status: false,
        message: "Product id should be present",
        data: null,
      });

    const cart = await AddTocart.findOne({ products: { $elemMatch: { _id: id } } });
    console.log("Cart:", cart);

    if (!cart)
      return res.status(404).json({
        errorcode: 2,
        status: false,
        message: "Product not found in the cart",
        data: null,
      });

    // Remove the product from the products array
    cart.products.pull({ _id: id });
    await cart.save();

    return res.status(200).json({
      errorcode: 0,
      status: true,
      message: "Product removed successfully from the cart",
      data: null,
    });
  } catch (error) {
    console.log("Error:", error.message);
    return res.status(500).json({
      errorcode: 5,
      status: false,
      message: error.message,
      data: null,
    });
  }
}

