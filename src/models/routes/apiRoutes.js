const express = require('express');
const router = express.Router();
const data = require('../models/roomModel.js');

//Get
router.get('/room',(req, res) => {
    const { type, price, isBooked, features} = req.query;

    let filteredRoom = data
    .filter(
        (room) =>
            !type || room.type.toLowerCase() === type.toLowerCase(),
    )
    .filter((room) => !price || room.price < parseFloat(price))
    .filter((room) => {
        if (!features) return true;
        if (Array.isArray(room.features)) {
            return room.features.some((f) => String(f).toLowerCase().includes(features.toLowerCase()));
        }
        return String(room.features).toLowerCase().includes(features.toLowerCase());
    })
    .filter(
        (room) =>
            isBooked === undefined ||
            room.isBooked === (isBooked === 'true'),
);

return filteredRoom.length === 0
    ? res.status(404).json({
        status: 404,
        message: 'No rooms found matching the criteria',
        data: filteredRoom,
    })
: res.status(200).json({
        status: 200,
        message: 'Retrieved room successfully',
        data: filteredRoom,
    });
});

//post

router.post('/room', (req, res) => {
    const { type, price, features, isBooked } = req.body || {};

    if (type === undefined || price === undefined || features === undefined || isBooked === undefined) {
        return res.status(400).json({
            status: 400,
            message: 'Bad Request: Type, Price, features, and isBooked are required'
        });
    }

    const newItem = {
        id: data.length + 1,
        type,
        price,
        features,
        isBooked
    };

    data.push(newItem);

    res.status(201).json({
        status: 201,
        message: 'Room created successfully',
        data: newItem
    });
});





// PUT Routes for /rooms/:id
router.put('/room/:id', (req, res) => {
const id = parseInt(req.params.id);
const index = data.findIndex((d)=> d.id === id );
if (index === - 1) {
    return res.status(404).json({
        status: 404,
        message: `Room with ID ${id} not found`,
    });
}

data[index] ={ id, ... req.body };
res.status(200).json({
status: 200,
message: 'Room updated successfully',
data: data[index],
});
});


// DELETE Routes for /rooms/:id
router.delete('/room/:id', (req, res) => {
const id = parseInt(req.params.id);
const index = data.findIndex((d)=> d.id === id);

if (index === - 1) {
return res.status(404).json({
status: 404,
message: `Room with ID ${id} not found`
    });
}

data.splice(index, 1);
res.status(203).json({
status: 203,
message: 'Room deleted successfully'
    });
});
module.exports = router;