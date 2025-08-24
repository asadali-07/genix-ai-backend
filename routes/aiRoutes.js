import express from "express";
import { auth } from "../middlewares/auth.js";
import {upload} from '../configs/multer.js'
import { generateArticle, generateBlogTitle, generateCode, generateCoverLetter, generateEmail, generateImage, generateSocialContent, pdfSummary, removeImageBackground, removeImageObject, resumeReview } from "../controllers/aiController.js";

const aiRouter = express.Router();

aiRouter.post('/generate-article', auth, generateArticle);
aiRouter.post('/generate-blog-title', auth, generateBlogTitle);
aiRouter.post('/generate-social-content', auth, generateSocialContent);
aiRouter.post('/generate-email', auth, generateEmail);
aiRouter.post('/generate-cover-letter', auth, generateCoverLetter);
aiRouter.post('/generate-code', auth, generateCode);
aiRouter.post('/generate-image', auth, generateImage);
aiRouter.post('/remove-image-background', upload.single("image"), auth, removeImageBackground);
aiRouter.post('/remove-image-object', upload.single("image"), auth, removeImageObject);
aiRouter.post('/resume-review', upload.single("resume"), auth, resumeReview);
aiRouter.post('/pdf-summary', upload.single("pdf"), auth, pdfSummary);

export default aiRouter;
