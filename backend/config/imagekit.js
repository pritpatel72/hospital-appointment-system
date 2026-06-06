require("dotenv").config();

const ImageKit = require("@imagekit/nodejs");

const imagekit = new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
});

const buildImageUrl = (src, transformation = []) => {
    if (!src) return "";

    return imagekit.helper.buildSrc({
        urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT,
        src,
        transformation,
    });
};

module.exports = {
    imagekit,
    buildImageUrl,
};
