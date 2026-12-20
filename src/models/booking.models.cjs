module.exports = (sq, datatypes) => {
    const Booking = sq.define("Booking", {
        id: {
            type: datatypes.UUID,
            defaultValue: datatypes.UUIDV4,
            primaryKey: true,
        },
        totalSlotsBooked: {
            type: datatypes.INTEGER,
            allowNull: false,
              validate: {
                isInt: true,
                min: {
                    args: [1],
                    msg: "slots should be grater than 0",
                }
            }
        },
        totalTicketPrice: {
            type: datatypes.INTEGER,
            allowNull: false,
              validate: {
                isInt: true,
                min: {
                    args: [1],
                    msg: "price should be grater than 0",
                }
            }
        }
      },
    {
        timestamps: true,
        tableName: "eb_bookings_2",
    }
)
 Booking.associate = (model) => {
        Booking.belongsTo(model.User, { foreignKey: "userId", as: "customer" });
        Booking.belongsTo(model.Event, { foreignKey: "eventId", as: "bookedEvents"})
    };
    return Booking;
}