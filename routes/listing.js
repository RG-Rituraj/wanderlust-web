const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");

const Listing = require("../models/listing.js");
const {isLoggedIn} = require("../middleware.js");
const {isOwner} = require("../middleware.js");
const {validateListing} = require("../middleware.js");

const listingController = require("../controllers/listings.js");

const multer  = require('multer')

const {storage} = require("../cloudConfig.js")
 
const upload = multer({ storage })



// router.get("/" , (req,res) => {
//     res.send("root is working")
// });


router.route("/")
.get(wrapAsync(listingController.index ))
.post(isLoggedIn, upload.single('listing[image]'), validateListing , wrapAsync( listingController.createListing ));




//New Route
router.get("/new" , isLoggedIn, listingController.renderNewForm );

// search Route

router.get("/search" , listingController.searchListing);

router.get("/filter" , listingController.filterListing);




router.route("/:id")
.get(wrapAsync( listingController.showListing ))
.put(isLoggedIn, isOwner, upload.single('listing[image]'), validateListing, wrapAsync( listingController.updateListing ))
.delete(isLoggedIn, isOwner, wrapAsync( listingController.destroyListing));




//Edit Route
router.get("/:id/edit" , isLoggedIn, isOwner, wrapAsync( listingController.renderEditForm ));







module.exports = router;