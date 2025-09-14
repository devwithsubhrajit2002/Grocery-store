const Order = require('../models/Order');
const User = require('../models/User');

exports.createOrder = async (req, res) => {
    const order = new Order(req.body);
    try {
        await order.save();

        // Find nearby retailers
        const { location } = req.body;
        const retailers = await User.find({
            location: {
                $near: {
                    $geometry: { type: 'Point', coordinates: location },
                    $maxDistance: 1000
                }
            },
            role: 'retailer'
        });

        // Notify retailers (this can be improved with a real-time solution like WebSockets)
        retailers.forEach(retailer => {
            console.log(`Notify retailer ${retailer._id}`);
        });

        res.status(201).send(order);
    } catch (error) {
        res.status(400).send(error);
    }
};
