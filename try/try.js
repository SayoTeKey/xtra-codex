obj = {
    "errors": [
        {
            "code": 1257,
            "title": "INVALID PROPERTY CODE",
            "status": 400,
            "detail": "Provider Error - INVALID PROPERTY CODE",
            "source": {
                "parameter": "hotelIds=YXLEJVIV"
            }
        }
    ]
}

console.log(obj);
console.log(obj.errors.map((hotel) => hotel.title));
