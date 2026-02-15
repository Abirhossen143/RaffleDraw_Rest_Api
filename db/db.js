const createTicket = require("../models/draw");

let tickets = [];

const find = () => tickets;

const crateUser = (username, price) => {
  const ticket = createTicket(username, price);
  tickets.push(ticket);
  return ticket;
};
// create Maltiple user who can buy many ticket

const bulkuser = (username, price, quantity) => {
  Array.from({ length: quantity }, () => {
    const result = createTicket(username, price);
    tickets.push(result);
    return result;
  });
  return tickets;
};

// find ticket by id
const findById = (ticketId) => {
  return tickets.find((t) => t.id === ticketId);
};
// find user by username
const findByuser = (username) => {
  return tickets.filter((t) => t.username === username);
};
// upadated ticket by id

const upDatedTicket = (TicketID, ticketBody) => {
  const id = findById(TicketID);
  if (!id) {
    return null;
  }
  Object.assign(id, { ...ticketBody, updatedAt: new Date() });
  return id;
};

// updated ticket By username
const updatedByuser = (username, userBody) => {
  const user = findByuser(username);
  if (user.length === 0) {
    return null;
  }
  user.forEach((ticket) => {
    Object.assign(ticket, { ...userBody, updatedAt: new Date() });
  });

  return user;
};

// delete by id
const deleteById = (ticketId) => {
  tickets = tickets.filter((t) => t.id !== ticketId);

  return tickets;
};
const deleteByuser = (userId) => {
  tickets = tickets.filter((t) => t.username !== userId);
  return tickets;
};
// draw by source
const draw = (winnerCount) => {
  if (winnerCount > tickets.length) winnerCount = tickets.length;
  const pool = [...tickets];
  return Array.from({ length: winnerCount }, () => {
    const randomIndex = Math.floor(Math.random() * pool.length);
    return pool.splice(randomIndex, 1)[0];
  });
};

module.exports = {
  find,
  crateUser,
  bulkuser,
  findById,
  findByuser,
  upDatedTicket,
  updatedByuser,
  deleteById,
  deleteByuser,
  draw,
};
