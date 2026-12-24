const express = require('express');
const router = express.Router();

/* lista de seriados  */
router.get('/', async function(req, res) {
    const collection = req.db.collection('seriados');
    const docs = await collection.find({}).toArray();
    res.render('seriados', {
        "seriados" : docs
    });
});
 
module.exports = router;
