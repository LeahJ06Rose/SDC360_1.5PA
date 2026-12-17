exports.render =
    function (req, res) {
        const myName = "Leah Jones";
        const title = "The MEAN Stack";
        const definitions = [
            {
                name: "MongoDB",
                description: "MongoDB is an open source database that stores various form of data"
            },
            {
                name: "Express",
                description: "A lightweight Node.js framework for building APIs and handling server-side logic"
            },
            {
                name: "Angular",
                description: "A front-end web development framework used to create dynamic applications"
            },
            {
                name: "Node.js",
                description: "A JavaScript runtime for building scalable server-side applications"
            }
        ];

        res.render('index', {
            myName: myName,
            title: title,
            definitions: definitions
        });
    };