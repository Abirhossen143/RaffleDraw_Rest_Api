const router = require("express").Router();

const db = require("../db/db");
router
  .route("/t/:ticketid")
  .get((req, res) => {
    const ticketId = req.params.ticketid;
    const ticket = db.findById(ticketId);
    res.status(200).json(ticket);
  })
  .patch((req, res) => {
    const ticketId = req.params.ticketid;
    const updatedTicket = db.upDatedTicket(ticketId, req.body);
    res
      .status(200)
      .json({ message: "Update Ticket Sucessfully", updatedTicket });
  })
  .delete((req, res) => {
    const ticketId = req.params.ticketid;
    db.deleteById(ticketId);
    res.status(203).send();
  });
router
  .route("/u/:username")
  .get((req, res) => {
    const userName = req.params.username;
    const user = db.findByuser(userName);
    res.status(200).json(user);
  })
  .patch((req, res) => {
    const userName = req.params.username;
    const UpdatedUser = db.updatedByuser(userName, req.body);
    res
      .status(200)
      .json({ message: "Updated By User SucessFully", UpdatedUser });
  })
  .delete((req, res) => {
    const userName = req.params.username;
    db.deleteByuser(userName);
    res.status(203).send();
  });

router.get("/draw", (req, res) => {
  const winnerCount = req.query.wc ?? 3;
  const winner = db.draw(winnerCount);
  res.status(200).json({ message: "Winner Found", winner });
});
router.get("", (_req, res) => {
  const findTicket = db.find();
  res.status(200).json(findTicket);
});
router.post("/bulk", (req, res) => {
  const { username, price, quantity } = req.body;
  const tickets = db.bulkuser(username, price, quantity);
  res.status(201).json({ message: "Sucessfully Created BulkUser", tickets });
});
router.post("/sell", (req, res) => {
  const { username, price } = req.body;
  const ticket = db.crateUser(username, price);
  res.status(201).json({ message: "Sucessfully Created User", ticket });
});

module.exports = router;
