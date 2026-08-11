const express =require("express");
const router = express.Router();
const User = require("../models/user");
const wrapAsync = require("../utils/wrapAsync");
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware");

const userControllers = require("../controllers/users");

router
    .route("/signup")
    .get(userControllers.renderSignupForm)
    .post(wrapAsync(userControllers.signUp)
);

router
    .route("/login")
    .get(userControllers.renderLoginForm)
    .post(
    saveRedirectUrl,
    passport.authenticate("local", {
        failureRedirect: "/login",
        failureFlash: true,
    }),
    userControllers.Login,
);

router.get("/logout" , userControllers.Logout);

module.exports = router;