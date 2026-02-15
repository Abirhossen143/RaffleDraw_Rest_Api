#Lottery Api:
1.Sell Ticket
2.Update ticket
3.delete ticket
4.bulk buy( One Can buy many Ticket)
5.get all ticket
6.get ticket by id
7.raffle draw

Model:
user:username,userid,
ticket:price,date

db Thing:
1.create user
2.bulkticket
3.getallticket
3.updatebyusername
4.upadatabyid
4.deletebyusername
4.deletebyid
5.find
6.findbyid
7.findbyuser
8.draw

Routes:
--/ticket/t/:ticketid ---- Get find single ticket by id
--/ticket/t/:ticketid ---- Patch find single ticket by id
--/ticket/t/:ticketid ---- Delete find single ticket by id
--/ticket/u/:username ---- Get find ticket by username
--/ticket/u/:username ---- Delete find ticket by username
--/ticket/u/:username ---- Patch find ticket by username
--/ticket/draw
--/ticket/bulk
--/ticket/sell
--ticket/ ---find all ticket
