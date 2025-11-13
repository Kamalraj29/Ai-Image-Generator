import express from 'express';
import * as dotenv from 'dotenv';
import OpenAI from 'openai';

dotenv.config();

const router = express.Router();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

router.route('/').get((req, res) => {
  res.status(200).json({ message: 'Hello from DALL-E!' });
});

router.route('/').post(async (req, res) => {
  try {
    const { prompt } = req.body;

    const aiResponse = await openai.images.generate({
      model: 'gpt-image-1',
      prompt,
      size: '1024x1024',
    });

    // ✅ Get base64 image data
    const imageBase64 = aiResponse.data[0].b64_json;

    res.status(200).json({ photo: imageBase64 });
  } catch (error) {
    console.error(error);
    if (error.code === 'billing_hard_limit_reached') {
      res.status(402).json({ message: 'Billing limit reached. Please check your OpenAI account.' });
    } else {
      res.status(500).send(error?.response?.data?.error?.message || 'Something went wrong');
    }
  }
});

export default router;
