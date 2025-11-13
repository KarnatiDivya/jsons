data = [{
    "id": "1",
    "name": "x"
}, {
    "id": "2",
    "name": "y"
}, {
    "id": "3",
    "name": "z"
}, {
    "id": "4",
    "name": "p"
}]
let options = {
        "method": "POST",
        "headers": {
            "Content-Type": "application\Json"
        }
    }
    // http://localhost:3000/todo
for (let i = 0; i < data.length; i++) {
    let obj = data[i]
    fetch("http://localhost:3000/todo", options)
        .then(res => {
            if (res.ok) {
                console.log(res.statusText);

            } else {
                console.log("data not post");

            }
        })
}