import { Router, type IRouter } from "express";
import healthRouter from "./health";
import authRouter from "./auth";
import teachersRouter from "./teachers";
import admissionsRouter from "./admissions";
import contactsRouter from "./contacts";
import galleryRouter from "./gallery";
import programsRouter from "./programs";
import statsRouter from "./stats";
import settingsRouter from "./settings";

const router: IRouter = Router();

router.use(healthRouter);
router.use(authRouter);
router.use(teachersRouter);
router.use(admissionsRouter);
router.use(contactsRouter);
router.use(galleryRouter);
router.use(programsRouter);
router.use(statsRouter);
router.use(settingsRouter);

export default router;
