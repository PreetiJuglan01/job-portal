const cloudinary = require("../config/cloudinary");
const path = require("path");

const uploadResume = (fileBuffer, originalName) => {
  return new Promise((resolve, reject) => {
    const extension = path.extname(originalName);
    const fileName = path.basename(originalName, extension);

    const stream = cloudinary.uploader.upload_stream(
      {
        resource_type: "image",
        folder: "job-portal/resumes",
        public_id: fileName,
      },
      (error, result) => {
        if (error) {
          reject(error);
        } else {
          resolve(result);
        }
      },
    );

    stream.end(fileBuffer);
  });
};

module.exports = uploadResume;
