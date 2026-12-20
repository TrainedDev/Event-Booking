export const verifyReqData = (evenName, location, description) => {
  const fields = [evenName, location, description];

  for (const value of fields) {
    if (typeof value !== "string" || value.trim() === "") {
      throw new Error("empty fields not allowed");
    }
  }
};

export const filterEventData = (data) => {
    const filteredData = {};

    const allowedFields = [
        "eventName",
        "location",
        "description",
        "totalSlots",
        "ticketPrice",
        "startDate"
    ];

    for (const key of allowedFields) {
        if (data[key] !== undefined) {
            filteredData[key] = data[key];
        }
    }

    return filteredData;
};