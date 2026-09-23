const Media = require('../models/Media');

const mediaUrlPattern = /^\/api\/media\/([a-f\d]{24})$/i;

exports.saveImage = async (file, purpose = 'service') => {
    if (!file || !file.buffer || !file.mimetype) {
        throw new Error('Uploaded image data is missing');
    }

    const media = await Media.create({
        filename: file.originalname || 'image',
        contentType: file.mimetype,
        data: file.buffer,
        purpose
    });

    return `/api/media/${media._id}`;
};

exports.deleteImageByUrl = async (url) => {
    const match = typeof url === 'string' ? url.match(mediaUrlPattern) : null;
    if (!match) return;
    await Media.findByIdAndDelete(match[1]);
};
