function response(message, status, data = null) {
  const response = {
    status: status,
    message,
  };

  if (!data) {
    // response.data = {};
  } else {
    response.data = data;
  }

  return response;
}

function success(message, data = null) {
  return response(message, true, data);
}

function error(message, data = null) {
  return response(message, false, data);
}

module.exports = { response, success, error };