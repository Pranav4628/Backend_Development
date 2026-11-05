let users = [
    {
      "id": 1,
      "firstName": "Rahul",
      "lastName": "Sharma",
      "email": "rahul.sharma@example.com",
      "password": "hashed_password_123",
      "phone": "+919876543210",
      "profileImage": "https://i.pravatar.cc/150?img=12",
      "role": "customer",
      "address": {
        "street": "123 MG Road",
        "city": "Pune",
        "state": "Maharashtra",
        "country": "India",
        "zipCode": "411001"
      },
      "isActive": true,
      "createdAt": "2025-01-15T10:30:00Z"
    },
    {
      "id": 2,
      "firstName": "Priya",
      "lastName": "Patel",
      "email": "priya.patel@example.com",
      "password": "hashed_password_456",
      "phone": "+919876543211",
      "profileImage": "https://i.pravatar.cc/150?img=47",
      "role": "customer",
      "address": {
        "street": "45 Park Street",
        "city": "Mumbai",
        "state": "Maharashtra",
        "country": "India",
        "zipCode": "400001"
      },
      "isActive": true,
      "createdAt": "2025-02-10T08:15:00Z"
    },
    {
      "id": 3,
      "firstName": "Amit",
      "lastName": "Verma",
      "email": "amit.verma@example.com",
      "password": "hashed_password_789",
      "phone": "+919876543212",
      "profileImage": "https://i.pravatar.cc/150?img=11",
      "role": "customer",
      "address": {
        "street": "78 Civil Lines",
        "city": "Delhi",
        "state": "Delhi",
        "country": "India",
        "zipCode": "110001"
      },
      "isActive": true,
      "createdAt": "2025-03-05T12:45:00Z"
    },
    {
      "id": 4,
      "firstName": "Sneha",
      "lastName": "Desai",
      "email": "sneha.desai@example.com",
      "password": "hashed_password_321",
      "phone": "+919876543213",
      "profileImage": "https://i.pravatar.cc/150?img=44",
      "role": "customer",
      "address": {
        "street": "22 FC Road",
        "city": "Pune",
        "state": "Maharashtra",
        "country": "India",
        "zipCode": "411004"
      },
      "isActive": true,
      "createdAt": "2025-03-20T09:20:00Z"
    },
    {
      "id": 5,
      "firstName": "Arjun",
      "lastName": "Mehta",
      "email": "arjun.mehta@example.com",
      "password": "hashed_password_654",
      "phone": "+919876543214",
      "profileImage": "https://i.pravatar.cc/150?img=13",
      "role": "customer",
      "address": {
        "street": "56 Brigade Road",
        "city": "Bangalore",
        "state": "Karnataka",
        "country": "India",
        "zipCode": "560001"
      },
      "isActive": true,
      "createdAt": "2025-04-12T14:10:00Z"
    },
    {
      "id": 6,
      "firstName": "Ananya",
      "lastName": "Reddy",
      "email": "ananya.reddy@example.com",
      "password": "hashed_password_987",
      "phone": "+919876543215",
      "profileImage": "https://i.pravatar.cc/150?img=45",
      "role": "customer",
      "address": {
        "street": "89 Jubilee Hills",
        "city": "Hyderabad",
        "state": "Telangana",
        "country": "India",
        "zipCode": "500033"
      },
      "isActive": true,
      "createdAt": "2025-05-18T11:00:00Z"
    },
    {
      "id": 7,
      "firstName": "Karan",
      "lastName": "Malhotra",
      "email": "karan.malhotra@example.com",
      "password": "hashed_password_159",
      "phone": "+919876543216",
      "profileImage": "https://i.pravatar.cc/150?img=14",
      "role": "customer",
      "address": {
        "street": "34 Park Avenue",
        "city": "Jaipur",
        "state": "Rajasthan",
        "country": "India",
        "zipCode": "302001"
      },
      "isActive": false,
      "createdAt": "2025-06-22T16:30:00Z"
    },
    {
      "id": 8,
      "firstName": "Neha",
      "lastName": "Kapoor",
      "email": "neha.kapoor@example.com",
      "password": "hashed_password_753",
      "phone": "+919876543217",
      "profileImage": "https://i.pravatar.cc/150?img=48",
      "role": "customer",
      "address": {
        "street": "12 Connaught Place",
        "city": "Delhi",
        "state": "Delhi",
        "country": "India",
        "zipCode": "110001"
      },
      "isActive": true,
      "createdAt": "2025-07-08T07:50:00Z"
    },
    {
      "id": 9,
      "firstName": "Vikram",
      "lastName": "Singh",
      "email": "vikram.singh@example.com",
      "password": "hashed_password_852",
      "phone": "+919876543218",
      "profileImage": "https://i.pravatar.cc/150?img=15",
      "role": "customer",
      "address": {
        "street": "67 Anna Salai",
        "city": "Chennai",
        "state": "Tamil Nadu",
        "country": "India",
        "zipCode": "600002"
      },
      "isActive": true,
      "createdAt": "2025-08-14T13:25:00Z"
    },
    {
      "id": 10,
      "firstName": "Isha",
      "lastName": "Nair",
      "email": "isha.nair@example.com",
      "password": "hashed_password_951",
      "phone": "+919876543219",
      "profileImage": "https://i.pravatar.cc/150?img=49",
      "role": "customer",
      "address": {
        "street": "90 MG Road",
        "city": "Kochi",
        "state": "Kerala",
        "country": "India",
        "zipCode": "682011"
      },
      "isActive": true,
      "createdAt": "2025-09-01T10:00:00Z"
    }
  ]

module.exports = users;