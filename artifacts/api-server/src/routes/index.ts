import { Router, type IRouter } from "express";
import healthRouter from "./health";
import authRouter from "./auth";
import usersRouter from "./users";
import statsRouter from "./stats";
import achievementsRouter from "./achievements";
import activityRouter from "./activity";
import themesRouter from "./themes";
import notificationsRouter from "./notifications";
import settingsRouter from "./settings";

const router: IRouter = Router();

router.use(healthRouter);
router.use(authRouter);
router.use(usersRouter);
router.use(statsRouter);
router.use(achievementsRouter);
router.use(activityRouter);
router.use(themesRouter);
router.use(notificationsRouter);
router.use(settingsRouter);

export default router;
