// Frontend and API live on different domains in production,
// so cookies must be SameSite=None and Secure there.
const crossSiteCookie =
  process.env.NODE_ENV === "PRODUCTION"
    ? { sameSite: "none", secure: true }
    : {};

const sendUserToken = (user, statusCode, res) => {
  const token = user.getJwtToken();
  const options = {
    expires: new Date(Date.now() + 90 * 24 * 60 * 1000),
    httpOnly: true,
    ...crossSiteCookie,
  };

  res.status(statusCode).cookie("token", token, options).json({
    success: true,
    user,
    token,
  });
};

const sendShopToken = (shop, statusCode, res) => {
  const token = shop.getJwtToken();
  const options = {
    expires: new Date(Date.now() + 90 * 24 * 60 * 1000),
    httpOnly: true,
    ...crossSiteCookie,
  };

  res.status(statusCode).cookie("shop_token", token, options).json({
    success: true,
    shop,
    token,
  });
};

export { sendUserToken, sendShopToken, crossSiteCookie };
