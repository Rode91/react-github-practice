const errorHandler = (err, req, res, next) => {
  const requestedStatus = Number(err.statusCode || err.status);
  const statusCode =
    Number.isInteger(requestedStatus) &&
    requestedStatus >= 400 &&
    requestedStatus <= 599
      ? requestedStatus
      : 500;
  const isClientError = statusCode >= 400 && statusCode < 500;

  if (!isClientError) {
    console.error(err);
  }

  res.status(statusCode).json({
    message: isClientError
      ? err.message
      : 'Internal server error',
  });
};

module.exports = errorHandler;

