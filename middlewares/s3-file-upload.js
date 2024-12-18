const aws = require("aws-sdk");
const multer = require("multer");
const multerS3 = require("multer-s3");
const multerSharp = require("multer-sharp-s3");
const path = require("path");
const crypto = require("crypto");
const { Access_Key_ID, Secret_Access_Key, BUCKET_NAME } = process.env;

const s3 = new aws.S3({
  accessKeyId: Access_Key_ID,
  secretAccessKey: Secret_Access_Key,
  Bucket: BUCKET_NAME,
});

const getFileKey = (file, folder) => {
  if (!file) return false;
  const name = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15) + path.extname(file.originalname);
  return `${folder}/${name}`;
};

const s3StorageAdminProfile = multerS3({
  s3: s3,
  bucket: BUCKET_NAME,
  acl: "public-read",
  metadata: (req, file, callBack) => callBack(null, { fieldName: file.fieldname }),
  contentType: multerS3.AUTO_CONTENT_TYPE,
  serverSideEncryption: "AES256",
  cacheControl: "max-age=31536000",
  key: (req, file, cb) => cb(null, getFileKey(file, "admin")),
});

const s3StorageUserProfile = multerS3({
  s3: s3,
  bucket: BUCKET_NAME,
  acl: "public-read",
  metadata: (req, file, callBack) => callBack(null, { fieldName: file.fieldname }),
  contentType: multerS3.AUTO_CONTENT_TYPE,
  serverSideEncryption: "AES256",
  cacheControl: "max-age=31536000",
  key: (req, file, cb) => cb(null, getFileKey(file, "user")),
});

const s3StorageMainCategoryImage = multerS3({
  s3: s3,
  bucket: BUCKET_NAME,
  acl: "public-read",
  metadata: (req, file, callBack) => callBack(null, { fieldName: file.fieldname }),
  contentType: multerS3.AUTO_CONTENT_TYPE,
  serverSideEncryption: "AES256",
  cacheControl: "max-age=31536000",
  key: (req, file, cb) => cb(null, getFileKey(file, "mainCategory")),
});

const s3StorageCategoryImage = multerS3({
  s3: s3,
  bucket: BUCKET_NAME,
  acl: "public-read",
  metadata: (req, file, callBack) => callBack(null, { fieldName: file.fieldname }),
  contentType: multerS3.AUTO_CONTENT_TYPE,
  serverSideEncryption: "AES256",
  cacheControl: "max-age=31536000",
  key: (req, file, cb) => cb(null, getFileKey(file, "category")),
});

const s3StorageSubCategoryImage = multerS3({
  s3: s3,
  bucket: BUCKET_NAME,
  acl: "public-read",
  metadata: (req, file, callBack) => callBack(null, { fieldName: file.fieldname }),
  contentType: multerS3.AUTO_CONTENT_TYPE,
  serverSideEncryption: "AES256",
  cacheControl: "max-age=31536000",
  key: (req, file, cb) => cb(null, getFileKey(file, "subCategory")),
});

const s3StorageBranchImage = multerS3({
  s3: s3,
  bucket: BUCKET_NAME,
  acl: "public-read",
  metadata: (req, file, callBack) => callBack(null, { fieldName: file.fieldname }),
  contentType: multerS3.AUTO_CONTENT_TYPE,
  serverSideEncryption: "AES256",
  cacheControl: "max-age=31536000",
  key: (req, file, cb) => cb(null, getFileKey(file, "branch")),
});
const s3StorageBullSemenImage = multerS3({
  s3: s3,
  bucket: BUCKET_NAME,
  acl: "public-read",
  metadata: (req, file, callBack) => callBack(null, { fieldName: file.fieldname }),
  contentType: multerS3.AUTO_CONTENT_TYPE,
  serverSideEncryption: "AES256",
  cacheControl: "max-age=31536000",
  key: (req, file, cb) => cb(null, getFileKey(file, "BullSemen")),
});

const s3StorageBreedImage = multerS3({
  s3: s3,
  bucket: BUCKET_NAME,
  acl: "public-read",
  metadata: (req, file, callBack) => callBack(null, { fieldName: file.fieldname }),
  contentType: multerS3.AUTO_CONTENT_TYPE,
  serverSideEncryption: "AES256",
  cacheControl: "max-age=31536000",
  key: (req, file, cb) => cb(null, getFileKey(file, "breed")),
});

const s3StorageBullImage = multerS3({
  s3: s3,
  bucket: BUCKET_NAME,
  acl: "public-read",
  metadata: (req, file, callBack) => callBack(null, { fieldName: file.fieldname }),
  contentType: multerS3.AUTO_CONTENT_TYPE,
  serverSideEncryption: "AES256",
  cacheControl: "max-age=31536000",
  key: (req, file, cb) => cb(null, getFileKey(file, "bull")),
});

const s3StorageSemenCenterImage = multerS3({
  s3: s3,
  bucket: BUCKET_NAME,
  acl: "public-read",
  metadata: (req, file, callBack) => callBack(null, { fieldName: file.fieldname }),
  contentType: multerS3.AUTO_CONTENT_TYPE,
  serverSideEncryption: "AES256",
  cacheControl: "max-age=31536000",
  key: (req, file, cb) => cb(null, getFileKey(file, "semencenter")),
});

const s3StorageStaffManagement = multerS3({
  s3: s3,
  bucket: BUCKET_NAME,
  acl: "public-read",
  metadata: (req, file, callBack) => callBack(null, { fieldName: file.fieldname }),
  contentType: multerS3.AUTO_CONTENT_TYPE,
  serverSideEncryption: "AES256",
  cacheControl: "max-age=31536000",
  key: (req, file, cb) => cb(null, getFileKey(file, "staffManagement")),
});
const s3StorageBannerImage = multerS3({
  s3: s3,
  bucket: BUCKET_NAME,
  acl: "public-read",
  metadata: (req, file, callBack) => callBack(null, { fieldName: file.fieldname }),
  contentType: multerS3.AUTO_CONTENT_TYPE,
  serverSideEncryption: "AES256",
  cacheControl: "max-age=31536000",
  key: (req, file, cb) => cb(null, getFileKey(file, "banner")),
});
// const s3StorageBullsemenvideo = multerS3({
//   s3: s3,
//   bucket: BUCKET_NAME,
//   acl: "public-read",
//   metadata: (req, file, callBack) =>
//     callBack(null, { fieldName: file.fieldname }),
//   contentType: multerS3.AUTO_CONTENT_TYPE,
//   serverSideEncryption: "AES256",
//   cacheControl: "max-age=31536000",
//   key: (req, file, cb) => cb(null, getFileKey(file, "BullSemen")),
// });
const s3StorageComp = multerSharp({
  s3: s3,
  Bucket: BUCKET_NAME,
  Key: (req, file, cb) => crypto.pseudoRandomBytes(16, (err, raw) => cb(err, err ? undefined : raw.toString("hex") + path.extname(file.originalname))),
  ACL: "public-read",
  contentType: multerS3.AUTO_CONTENT_TYPE,
  serverSideEncryption: "AES256",
  cacheControl: "max-age=31536000",
  withMetadata: true,
  toFormat: { type: "jpeg", options: { progressive: true, quality: 40 } },
});

module.exports = {
  s3: s3,
  uploadS3AdminProfile: multer({ storage: s3StorageAdminProfile }),
  uploadS3UserProfile: multer({ storage: s3StorageUserProfile }),
  uploadS3MainCategoryImage: multer({ storage: s3StorageMainCategoryImage }),
  uploadS3CategoryImage: multer({ storage: s3StorageCategoryImage }),
  uploadS3SubCategoryImage: multer({ storage: s3StorageSubCategoryImage }),
  uploadS3BranchImage: multer({ storage: s3StorageBranchImage }),
  uploadS3BullSemenImage: multer({ storage: s3StorageBullSemenImage }),
  uploadS3BreedImage: multer({ storage: s3StorageBreedImage }),
  uploadS3BullImage: multer({ storage: s3StorageBullImage }),
  uploadS3SemenCenterImage: multer({ storage: s3StorageSemenCenterImage }),
  uploadS3StaffManagement: multer({ storage: s3StorageStaffManagement }),
  uploadS3Banner: multer({ storage: s3StorageBannerImage }),
  uploadS3Sharp: multer({ storage: s3StorageComp }),
  // uploadS3BullSemenVideo: multer({
  //   storage: s3StorageBullsemenvideo,
  // }),
};
