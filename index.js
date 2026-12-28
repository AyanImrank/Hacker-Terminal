let dot1 = document.getElementById("dot1")
let dot2 = document.getElementById("dot2")
let dot3 = document.getElementById("dot3")
let dot4 = document.getElementById("dot4")
let dot5 = document.getElementById("dot5")
let init = document.getElementById("Init")
let reading = document.getElementById("reading")
let detected = document.getElementById("detected")
let personal = document.getElementById("personal")
let cleaning = document.getElementById("cleaning")
let token1 ;
let token2 ;
let token3 ;
let token4 ;
let token5 ;
async function hackerTerminal1() {
    await new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve(init.innerText = "Initalizing Hacking")
        }, 500);
    })
}

hackerTerminal1();

function dots1() {
    token1 = setInterval(() => {
        if ((dot1.innerText.length >= 3)) {
            dot1.innerText = ""
        }

        else if (dot1.innerText.length >= 0) {
            dot1.innerText += "."

        }
        
    }, 500);
}

dots1()






async function hackerTerminal2() {
    await new Promise((resolve, reject) => {
        setTimeout(() => {
            clearInterval(token1)
            resolve(reading.innerText = "Reading your Files")
        }, 3500);
    })
    function dots2() {
        token2 =  setInterval(() => {
            if ((dot2.innerText.length >= 3)) {
                dot2.innerText = ""
            }

            else if (dot2.innerText.length >= 0) {
                dot2.innerText += "."

            }

        }, 500);
    }
    dots2()

}
hackerTerminal2()





async function hackerTerminal3() {
    await new Promise((resolve, reject) => {
        setTimeout(() => {
            clearInterval(token2)
            resolve(detected.innerText = "Password Files Detected")
        }, 7000);
    })
    function dots3() {
    token3 = setInterval(() => {
        if ((dot3.innerText.length >= 3)) {
            dot3.innerText = ""
        }

        else if (dot3.innerText.length >= 0) {
            dot3.innerText += "."

        }

    }, 500);
    
} 

dots3()


}

hackerTerminal3()








async function hackerTerminal4() {
    await new Promise((resolve, reject) => {
        setTimeout(() => {
            clearInterval(token3)
            resolve(personal.innerText = "Sending all personal files to server")
        }, 11000);
    })
    function dots4() {
    token4 = setInterval(() => {
        if ((dot4.innerText.length >= 3)) {
            dot4.innerText = ""
        }

        else if (dot4.innerText.length >= 0) {
            dot4.innerText += "."

        }

    }, 500);
}

dots4()
}

hackerTerminal4()
















async function hackerTerminal5() {
    await new Promise((resolve, reject) => {
        setTimeout(() => {
            clearInterval(token4)
            resolve(cleaning.innerText = "Cleaning up")
        }, 15000);
    })
    function dots5() {
    token5 = setInterval(() => {
        if ((dot5.innerText.length >= 3)) {
            dot5.innerText = ""
        }

        else if (dot5.innerText.length >= 0) {
            dot5.innerText += "."

        }

    }, 500);
}
dots5()
}

hackerTerminal5()


async function hackerTerminal6() {
    await new Promise((resolve, reject)=>{
        setTimeout(() => {
            clearInterval(token5)
        }, 19000);
    })
}

hackerTerminal6()