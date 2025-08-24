import sql from "../configs/db.js";
import { clerkClient } from "@clerk/express";
import cloudinary from "../configs/cloudinary.js";
import { generateResponse } from "../services/gemini.js";
import FormData from "form-data";
import axios from "axios";
import fs from "fs";
import pdf from "pdf-parse/lib/pdf-parse.js";

export const generateArticle = async (req, res) => {
  try {
    const { userId } = req.auth();
    const { prompt, length } = req.body;
    const plan = req.plan;

    const free_usage = req.free_usage;
    if (plan !== "premium" && free_usage >= 10) {
      return res.json({
        success: false,
        message: "Limit reached. Upgrade to continue.",
      });
    }

    const content = await generateResponse(prompt, length);

    await sql`INSERT INTO creations (user_id,prompt,content,type) VALUES (${userId},${prompt},${content},'article')`;
    if (plan !== "premium") {
      await clerkClient.users.updateUserMetadata(userId, {
        privateMetadata: {
          free_usage: free_usage + 1,
        },
      });
    }
    // console.log("Free", free_usage);
    res.json({ success: true, content });
  } catch (error) {
    console.log(error.message);
    res.json({ success: false, message: error.message });
  }
};

export const generateBlogTitle = async (req, res) => {
  try {
    const { userId } = req.auth();
    const { prompt } = req.body;
    const plan = req.plan;
    const free_usage = req.free_usage;
    if (plan !== "premium" && free_usage >= 10) {
      return res.json({
        success: false,
        message: "Limit reached. Upgrade to continue.",
      });
    }
    const content = await generateResponse(prompt, 50);
    await sql`INSERT INTO creations (user_id,prompt,content,type) VALUES (${userId},${prompt},${content},'blog-title')`;
    if (plan !== "premium") {
      await clerkClient.users.updateUserMetadata(userId, {
        privateMetadata: {
          free_usage: free_usage + 1,
        },
      });
    }
    console.log("Free", free_usage);
    res.json({ success: true, content });
  } catch (error) {
    console.log(error.message);
    res.json({ success: false, message: error.message });
  }
};

export const generateCoverLetter = async (req, res) => {
  try {
    const { userId } = req.auth();
    const { jobTitle, jobDescription } = req.body;

    const plan = req.plan;
    const free_usage = req.free_usage;

    if (plan !== "premium" && free_usage >= 10) {
      return res.json({
        success: false,
        message: "Limit reached. Upgrade to continue.",
      });
    }

    const prompt = `You are a career coach. Write a tailored cover letter for the job:
    - Job Title: ${jobTitle}
    - Job Description: ${jobDescription}
    
    The cover letter should be professional, concise (300-400 words), and highlight the candidate’s fit for the role.`;

    const content = await generateResponse(prompt, 600);

    await sql`
      INSERT INTO creations (user_id, prompt, content, type)
      VALUES (${userId}, ${jobTitle} - ${
      jobDescription.length > 20
        ? jobDescription.slice(0, 20) + "..."
        : jobDescription
    }, ${content}, 'letter')
    `;

    if (plan !== "premium") {
      await clerkClient.users.updateUserMetadata(userId, {
        privateMetadata: {
          free_usage: free_usage + 1,
        },
      });
    }

    res.json({ success: true, content });
  } catch (error) {
    console.error("generateCoverLetter error:", error);
    res.json({ success: false, message: error.message });
  }
};

export const generateSocialContent = async (req, res) => {
  try {
    const { userId } = req.auth();
    const { platform, prompt, tone } = req.body;
    const plan = req.plan;
    const free_usage = req.free_usage;

    if (plan !== "premium" && free_usage >= 10) {
      return res.json({
        success: false,
        message: "Limit reached. Upgrade to continue.",
      });
    }

    let formatInstruction = "";
    if (platform === "twitter") {
      formatInstruction =
        "Generate a Twitter thread with multiple tweets (280 characters max each). Number them 1/n, 2/n, etc.";
    } else if (platform === "linkedin") {
      formatInstruction =
        "Generate a professional LinkedIn post. Keep it engaging and suitable for networking.";
    } else if (platform === "instagram") {
      formatInstruction =
        "Generate a catchy Instagram caption with emojis, hashtags, and call-to-action.";
    }

    const promptText = `Create ${platform} content based on the following topic:
    - Topic: ${prompt}
    - Tone: ${tone}
    - Format: ${formatInstruction}`;

    const content = await generateResponse(promptText, 600);

    await sql`
      INSERT INTO creations (user_id, prompt, content, type)
      VALUES (${userId}, ${promptText}, ${content}, 'social')
    `;

    if (plan !== "premium") {
      await clerkClient.users.updateUserMetadata(userId, {
        privateMetadata: {
          free_usage: free_usage + 1,
        },
      });
    }

    res.json({ success: true, content });
  } catch (error) {
    console.error("generateSocialContent error:", error);
    res.json({ success: false, message: error.message });
  }
};

export const generateEmail = async (req, res) => {
  try {
    const { userId } = req.auth();
    const { purpose, tone } = req.body; // e.g. purpose = "Requesting meeting", tone = "professional"
    const plan = req.plan;
    const free_usage = req.free_usage;

    if (plan !== "premium" && free_usage >= 10) {
      return res.json({
        success: false,
        message: "Limit reached. Upgrade to continue.",
      });
    }

    const prompt = `You are an expert email writer. Write a ${tone} email for the following purpose:
    - Purpose: ${purpose}
    - Keep it well-structured with subject, greeting, body, and closing.`;

    const content = await generateResponse(prompt, 400);

    await sql`
      INSERT INTO creations (user_id, prompt, content, type)
      VALUES (${userId}, ${prompt}, ${content}, 'email')
    `;

    if (plan !== "premium") {
      await clerkClient.users.updateUserMetadata(userId, {
        privateMetadata: {
          free_usage: free_usage + 1,
        },
      });
    }

    res.json({ success: true, content });
  } catch (error) {
    console.error("generateEmail error:", error);
    res.json({ success: false, message: error.message });
  }
};

export const generateCode = async (req, res) => {
  try {
    const { userId } = req.auth();
    const { question, language } = req.body;
    const plan = req.plan;

    const free_usage = req.free_usage;
    if (plan !== "premium" && free_usage >= 10) {
      return res.json({
        success: false,
        message: "Limit reached. Upgrade to continue.",
      });
    }
    const prompt = `you are a software engineer. Describe answer and generate code in ${language} for the following question: ${question}`;
    const content = await generateResponse(prompt, 1500);

    await sql`INSERT INTO creations (user_id,prompt,content,type) VALUES (${userId},${question},${content},'code')`;
    if (plan !== "premium") {
      await clerkClient.users.updateUserMetadata(userId, {
        privateMetadata: {
          free_usage: free_usage + 1,
        },
      });
    }
    res.json({ success: true, content });
  } catch (error) {
    console.log(error.message);
    res.json({ success: false, message: error.message });
  }
};

export const generateImage = async (req, res) => {
  try {
    const { userId } = req.auth();
    const { prompt, publish } = req.body;
    const plan = req.plan;

    if (plan !== "premium") {
      return res.json({
        success: false,
        message: "This feature is only available for premium subscriptions",
      });
    }

    const formData = new FormData();
    formData.append("prompt", prompt);
    const { data } = await axios.post(
      "https://clipdrop-api.co/text-to-image/v1",
      formData,
      {
        headers: { "x-api-key": process.env.CLIPDROP_API_KEY },
        responseType: "arraybuffer",
      }
    );

    const base64Image = `data:image/png;base64,${Buffer.from(
      data,
      "binary"
    ).toString("base64")}`;
    const { secure_url } = await cloudinary.uploader.upload(base64Image);

    await sql`INSERT INTO creations (user_id,prompt,content,type,publish) VALUES (${userId},${prompt},${secure_url},'image', ${
      publish ?? false
    })`;

    res.json({ success: true, content: secure_url });
  } catch (error) {
    console.log(error.message);
    console.error("generateImage error:", error);
    res.json({ success: false, message: error.message });
  }
};

export const removeImageBackground = async (req, res) => {
  try {
    const { userId } = req.auth();
    const plan = req.plan;

    if (plan !== "premium") {
      return res.json({
        success: false,
        message: "This feature is only available for premium subscriptions",
      });
    }

    if (!req.file) {
      return res.json({ success: false, message: "No image uploaded" });
    }

    // multer gives you the uploaded file here
    const filePath = req.file.path;

    // Upload to Cloudinary and remove background
    const { secure_url } = await cloudinary.uploader.upload(filePath, {
      transformation: [{ effect: "bgremoval" }],
    });

    // Save in DB
    await sql`
      INSERT INTO creations (user_id, prompt, content, type) 
      VALUES (${userId}, 'Remove background from image', ${secure_url}, 'image')
    `;

    res.json({ success: true, content: secure_url });
  } catch (error) {
    console.error("removeImageBackground error:", error);
    res.json({ success: false, message: error.message });
  }
};

export const removeImageObject = async (req, res) => {
  try {
    const { userId } = req.auth();
    const { object } = req.body; // comes as string from form-data
    const plan = req.plan;

    if (plan !== "premium") {
      return res.json({
        success: false,
        message: "This feature is only available for premium subscriptions",
      });
    }

    if (!req.file) {
      return res.json({ success: false, message: "No image uploaded" });
    }

    const { secure_url } = await cloudinary.uploader.upload(req.file.path, {
      transformation: [
        {
          effect: `gen_remove:prompt_${encodeURIComponent(object)}`,
        },
      ],
    });

    await sql`
      INSERT INTO creations (user_id,prompt,content,type)
      VALUES (${userId}, ${`Remove ${object} from image`}, ${secure_url}, 'image')
    `;

    res.json({ success: true, content: secure_url });
  } catch (error) {
    console.error("removeImageObject error:", error);
    res.json({ success: false, message: error.message });
  }
};

export const resumeReview = async (req, res) => {
  try {
    const { userId } = req.auth();
    const plan = req.plan;

    if (plan !== "premium") {
      return res.json({
        success: false,
        message: "This feature is only available for premium subscriptions",
      });
    }
    if (!req.file) {
      return res.json({ success: false, message: "No resume uploaded" });
    }

    if (req.file.size > 5 * 1024 * 1024) {
      return res.json({
        success: false,
        message: "Resume file size exceeds 5MB limit",
      });
    }

    const data = await fs.promises.readFile(req.file.path);
    const pdfData = await pdf(data);
    const prompt = `Review the following resume and provide constructive feedback on its strengths and weaknesses and areas for improvement. Resume Content: \n\n ${pdfData.text}`;

    const content = await generateResponse(prompt, 500);

    await sql`INSERT INTO creations (user_id,prompt,content,type) VALUES (${userId},'Review the uploaded Resume',${content},'resume-review')`;

    res.json({ success: true, content });
  } catch (error) {
    console.log(error.message);
    console.error("resumeReview error:", error);
    res.json({ success: false, message: error.message });
  }
};

export const pdfSummary = async (req, res) => {
  try {
    const { userId } = req.auth();
    const plan = req.plan;

    if (plan !== "premium") {
      return res.json({
        success: false,
        message: "This feature is only available for premium subscriptions",
      });
    }
    if (!req.file) {
      return res.json({ success: false, message: "No pdf uploaded" });
    }

    if (req.file.size > 10 * 1024 * 1024) {
      return res.json({
        success: false,
        message: "Pdf file size exceeds 10MB limit",
      });
    }

    const data = await fs.promises.readFile(req.file.path);
    const pdfData = await pdf(data);
    const prompt = `Summarize the following PDF: \n\n ${pdfData.text}`;

    const content = await generateResponse(prompt, 500);

    await sql`INSERT INTO creations (user_id,prompt,content,type) VALUES (${userId},'Review the uploaded PDF',${content},'pdf-review')`;

    res.json({ success: true, content });
  } catch (error) {
    console.log(error.message);
    console.error("pdfSummary error:", error);
    res.json({ success: false, message: error.message });
  }
};
