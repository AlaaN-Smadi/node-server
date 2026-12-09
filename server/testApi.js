const express = require('express');
const cors = require('cors');

const router = express.Router();

// preflightContinue lets OPTIONS requests reach the echo handler (with CORS
// headers already set) instead of being ended early by the cors middleware.
router.use(cors({ origin: '*', preflightContinue: true }));
router.use(express.json());
router.use(express.urlencoded({ extended: true }));
router.use(express.text({ type: ['text/*', 'application/xml'] }));

// Echo back everything the request carried
const echo = (req, res) => {
    res.json({
        method: req.method,
        body: req.body ?? null,
        headers: req.headers,
        query: req.query,
        token: 'some testing token'
    });
};

router.get('/', echo);
router.post('/', echo);
router.put('/', echo);
router.delete('/', echo);
router.options('/', echo);

module.exports = router;
