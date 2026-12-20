module.exports = (sq, datatypes) => {
    const User = sq.define("User", {
        id: {
            type: datatypes.UUID,
            defaultValue: datatypes.UUIDV4,
            primaryKey: true,
        },
        username: {
            type: datatypes.STRING,
            allowNull: false,
            validate: {
                is: {
                    args: /^[a-zA-Z]+$/,
                    msg: "only small and capital letters are allowed with no space"
                },
            },
        },
        email: {
            type: datatypes.STRING,
            allowNull: false,
            validate: {
                isEmail: {
                    msg: "invalid email",
                },
            },
        },
            password: {
            type: datatypes.STRING,
            allowNull: false,
            validate: {
                len: {
                    args: [10, 70],
                    msg: "password length should be between 10 and 70",
                },
            },
        },
        role:{
            type: datatypes.ENUM("customer", "event_organizer"),
            defaultValue: "customer",
        }
    },
    {
        timestamps: true,
        indexes: [{ fields: ["email"]}],
        tableName: "eb_users",
        scopes: {
            fetchEmail: (email) => ({
                where: { email },
            }),
            removePassword: {
                attributes: { exclude: ["password"] }
            },
        },
        hooks: {
            beforeSave: async (user) => {
                if(user.changed("password")) {
                    const bcrypt = require("bcrypt");
                    user.password = await bcrypt.hash(user.password, 10);
                }
            }
        } 
    },
);
    User.associate = (model) => {
        User.hasMany(model.Event, { foreignKey: "userId", as: "events", onDelete: "CASCADE", onUpdate: "CASCADE"});
    User.hasMany(model.Booking, { foreignKey: "userId", as: "bookings", onDelete: "CASCADE", onUpdate: "CASCADE"})
    }

    return User;
}