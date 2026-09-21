const AIQuestion = require('../models/AIQuestion');
const groqService = require('../services/groqService');
const svgGenerator = require('../services/svgGenerator');
const { v4: uuidv4 } = require('crypto').randomUUID || (() => Date.now().toString(36) + Math.random().toString(36));

// @desc    AI Chat - Mental health conversational assistant
// @route   POST /api/ai/chat
// @access  Public (optional auth)
exports.chat = async (req, res, next) => {
    try {
        const { message, sessionId, conversationHistory } = req.body;

        if (!message) {
            return res.status(400).json({
                success: false,
                message: 'Message is required'
            });
        }

        const session = sessionId || `session-${Date.now()}`;

        // Get AI response
        const aiResponse = await groqService.mentalHealthChat(message, conversationHistory || []);

        // Save to database
        const aiQuestion = await AIQuestion.create({
            user: req.user?._id || null,
            sessionId: session,
            type: 'chat',
            messages: [
                { role: 'user', content: message },
                { role: 'assistant', content: aiResponse }
            ]
        });

        res.json({
            success: true,
            sessionId: session,
            response: aiResponse,
            questionId: aiQuestion._id
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Generate infographic
// @route   POST /api/ai/infographic
// @access  Public (optional auth)
exports.generateInfographic = async (req, res, next) => {
    try {
        const { topic } = req.body;

        if (!topic) {
            return res.status(400).json({
                success: false,
                message: 'Topic is required'
            });
        }

        // Get infographic content from AI
        const content = await groqService.generateInfographicContent(topic);

        // Generate SVG
        const svgData = svgGenerator.generateInfographic(content);

        // Save to database
        const aiQuestion = await AIQuestion.create({
            user: req.user?._id || null,
            sessionId: `infographic-${Date.now()}`,
            type: 'infographic',
            messages: [{ role: 'user', content: `Generate infographic about: ${topic}` }],
            metadata: {
                topic,
                svgData
            }
        });

        res.json({
            success: true,
            topic,
            content,
            svg: svgData,
            questionId: aiQuestion._id
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Generate mood visualization
// @route   POST /api/ai/mood
// @access  Public (optional auth)
exports.generateMoodVisualization = async (req, res, next) => {
    try {
        const { mood } = req.body;

        if (!mood) {
            return res.status(400).json({
                success: false,
                message: 'Mood is required'
            });
        }

        const validMoods = ['happy', 'anxious', 'stressed', 'overwhelmed', 'hopeful'];
        const selectedMood = validMoods.includes(mood.toLowerCase()) ? mood.toLowerCase() : 'default';

        // Get mood-specific message from AI
        const aiMessage = await groqService.generateMoodText(selectedMood);

        // Generate SVG visualization
        const svgData = svgGenerator.generateMoodVisualization(selectedMood, aiMessage);

        // Save to database
        const aiQuestion = await AIQuestion.create({
            user: req.user?._id || null,
            sessionId: `mood-${Date.now()}`,
            type: 'mood',
            messages: [
                { role: 'user', content: `I'm feeling ${mood}` },
                { role: 'assistant', content: aiMessage }
            ],
            metadata: {
                mood: selectedMood,
                svgData
            }
        });

        res.json({
            success: true,
            mood: selectedMood,
            message: aiMessage,
            svg: svgData,
            questionId: aiQuestion._id
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Generate wellness tips
// @route   POST /api/ai/tips
// @access  Public (optional auth)
exports.generateTips = async (req, res, next) => {
    try {
        const { context } = req.body;

        // Get tips from AI
        const tips = await groqService.generateWellnessTips(context || 'general mental wellness');

        // Generate SVG card
        const svgData = svgGenerator.generateTipsCard(tips);

        // Save to database
        const aiQuestion = await AIQuestion.create({
            user: req.user?._id || null,
            sessionId: `tips-${Date.now()}`,
            type: 'tips',
            messages: [{ role: 'user', content: `Generate wellness tips for: ${context || 'general'}` }],
            metadata: {
                topic: context,
                svgData
            }
        });

        res.json({
            success: true,
            tips,
            svg: svgData,
            questionId: aiQuestion._id
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get user's AI interaction history
// @route   GET /api/ai/history
// @access  Private
exports.getHistory = async (req, res, next) => {
    try {
        const { type, limit = 20 } = req.query;
        const filter = { user: req.user._id };

        if (type) {
            filter.type = type;
        }

        const history = await AIQuestion.find(filter)
            .sort({ createdAt: -1 })
            .limit(parseInt(limit));

        res.json({
            success: true,
            count: history.length,
            history
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get all AI logs (Admin)
// @route   GET /api/ai/logs
// @access  Private/Admin
exports.getLogs = async (req, res, next) => {
    try {
        const { type, limit = 50, page = 1 } = req.query;
        const filter = {};

        if (type) {
            filter.type = type;
        }

        const skip = (parseInt(page) - 1) * parseInt(limit);
        const logs = await AIQuestion.find(filter)
            .populate('user', 'name email')
            .sort({ createdAt: -1 })
            .limit(parseInt(limit))
            .skip(skip);

        const total = await AIQuestion.countDocuments(filter);

        res.json({
            success: true,
            count: logs.length,
            total,
            page: parseInt(page),
            pages: Math.ceil(total / parseInt(limit)),
            logs
        });
    } catch (error) {
        next(error);
    }
};
