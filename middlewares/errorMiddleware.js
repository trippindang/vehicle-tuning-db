module.exports = (err, req, res, next) => {
    console.error('SERVER ERROR STACK:', err.stack);

    const statusCode = err.statusCode || 500;
    res.status(statusCode).json({
        message: err.message || 'Terjadi kesalahan pada server!',
        error: process.env.NODE_ENV === 'development' ? err.stack : undefined
    });
};