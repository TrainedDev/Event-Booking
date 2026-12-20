module.exports = (sq, datatypes) => {
    const Event = sq.define("Event", {
        id: {
            type: datatypes.UUID,
            defaultValue: datatypes.UUIDV4,
            primaryKey: true,
        },
        startDate: {
            allowNull: false,
            type: datatypes.DATEONLY,
            validate: {
              isDate: {
                 msg: "Start date must be a valid date (YYYY-MM-DD)",
            },
               notPast(value) {
                  const today = new Date().toISOString().split("T")[0];

                 if (value < today) {
                    throw new Error("Start date cannot be in the past");
            }
        },
             },
        },

        eventName: {
            type: datatypes.STRING,
            allowNull: false,
               validate: {
                    is: {
                       args: /^[a-zA-Z0-9\s]+$/,
                          msg: "Only letters, numbers and spaces are allowed"
                    }
               },
        },
        location: {
            type: datatypes.STRING,
            allowNull: false,
            validate: {
                is: {
                    args: /^[a-zA-Z0-9\s]+$/,
                    msg: "Only letters, numbers and spaces are allowed"
                },
            },
        },
        description: {
            type: datatypes.STRING,
            allowNull: false,
            validate: {
                is: {
                    args: /^[a-zA-Z0-9\s]+$/,
                    msg: "Only letters, numbers and spaces are allowed"
                },
            },
        },
        totalSlots: {
            type: datatypes.INTEGER,
            allowNull: false,
            validate: {
                isInt: true,
                min: {
                    args: [0],
                    msg: "Slots cannot be negative",
                }
            }
        },
        ticketPrice: {
            type: datatypes.INTEGER,
            allowNull: false,
            validate: {
                isInt: true,
                min: {
                    args: [0],
                    msg: "price should be grater than 0",
                }
            }
        },
    },
    {
        timestamps: true,
        tableName: "eb_events",
    }
)
      Event.associate = (model) => {
        Event.belongsTo(model.User, { foreignKey: "userId", as: "eventOrganizer" });
        Event.hasMany(model.Booking, { foreignKey: "eventId", as: "booked_customers", onDelete: "CASCADE", onUpdate: "CASCADE"})
    }

    return Event;
}