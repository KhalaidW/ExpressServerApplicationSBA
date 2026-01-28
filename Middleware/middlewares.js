export function logReq(req, res, next) {
    console.log(`${req.method} - ${req.url}`);

    if (req.body) {
        console.log(`Req Data:`, req.body);
    }

    next();
};

export function glodalErr(err, req, res, next) {
    res.status(err.status || 500).json({ error: "Server Error"});
}