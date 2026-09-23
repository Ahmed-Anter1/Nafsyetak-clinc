jest.mock('../models/Media', () => ({
    create: jest.fn(),
    findByIdAndDelete: jest.fn()
}));

const Media = require('../models/Media');
const { saveImage, deleteImageByUrl } = require('../utils/mediaStorage');

describe('mediaStorage', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    test('stores an uploaded image and returns its public API URL', async () => {
        Media.create.mockResolvedValue({ _id: '507f1f77bcf86cd799439011' });
        const file = {
            originalname: 'service.webp',
            mimetype: 'image/webp',
            buffer: Buffer.from('image-content')
        };

        await expect(saveImage(file, 'service'))
            .resolves.toBe('/api/media/507f1f77bcf86cd799439011');
        expect(Media.create).toHaveBeenCalledWith({
            filename: 'service.webp',
            contentType: 'image/webp',
            data: file.buffer,
            purpose: 'service'
        });
    });

    test('rejects missing upload data', async () => {
        await expect(saveImage({ mimetype: 'image/png' }))
            .rejects.toThrow('Uploaded image data is missing');
        expect(Media.create).not.toHaveBeenCalled();
    });

    test('deletes only MongoDB-backed media URLs', async () => {
        await deleteImageByUrl('/uploads/services/legacy.jpg');
        expect(Media.findByIdAndDelete).not.toHaveBeenCalled();

        await deleteImageByUrl('/api/media/507f1f77bcf86cd799439011');
        expect(Media.findByIdAndDelete).toHaveBeenCalledWith('507f1f77bcf86cd799439011');
    });
});
