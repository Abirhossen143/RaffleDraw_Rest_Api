const shortid = require("shortid");
/**
 *@param {string} username
 *@param {Number} price
 @returns {Object} 
 */

const createTicket = (username, price) => {
  return {
    id: shortid.generate(),
    username: username,
    price: price,
    createAT: new Date(),
    updateAt: new Date(),
  };
};
module.exports = createTicket;
