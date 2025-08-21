import data from "./data.json" with {type: "json"};

const title = document.getElementById(`title`);

function main(){
    title.addEventListener(`mouseover`, () => {
        title.style.animation = `changeToWhite 0.5s forwards`;
    });

    title.addEventListener(`mouseleave`, () => {
        title.style.animation = `changeToBlack 0.5s forwards`;
    });

    const choice = document.createElement(`select`);

    for(let i of data[`choices`]){
        choice.innerHTML += `<option>${i}</option>`;
    }

    document.body.appendChild(choice);

    const fight = document.createElement(`button`);
    fight.onclick = () => {
        ready();
        document.body.removeChild(fight);
        document.body.removeChild(choice);
        
    };

    fight.textContent = `Fight 💥`;
    setTimeout(() => {
        document.body.appendChild(fight);
        fight.style.animation = `btnMoveUp 1s forwards`;
    }, 1300);

    function ready(){
    title.innerText = `<- You Bot ->`;

    const bot = document.createElement(`div`);
    bot.id = `bot`;
    bot.innerText = `✊`;
    document.body.appendChild(bot);

    const you = document.createElement(`div`);
    you.id = `you`;
    you.innerText = `✊`;
    document.body.appendChild(you);

    setTimeout(() => {
        you.innerText = choice.value.split(` `)[1];

        bot.innerText = 
        data[`choices`][Math.floor(Math.random() * 2)].split(` `)[1];

        const result = document.createElement(`h2`);
        document.body.appendChild(result);

        const youPick = you.innerText;
        const botPick = bot.innerText;

        function win(){
            result.style.color = `lime`;
            result.innerText = `You Won`;
        }

        function lose(){
            result.style.color = `red`;
            result.innerText = `Bot Won`;
        }

        switch (true){
            case youPick === botPick:
                result.style.color = `gray`;
                result.innerText = `Tie`;
                break;
            
            case youPick === `✊` && botPick === `🤚`:
                lose();
                break;

            case youPick === `🤚` && botPick === `✊`:
                win()
                break;
            
            case youPick === `✌️` && botPick === `✊`:
                lose();
                break;
            
            case youPick === `✊` && botPick === `✌️`:
                win()
                break;
            
            case youPick === `🤚` && botPick === `✌️`:
                lose();
                break;
            
            case youPick === `✌️` && botPick === `🤚`:
                win();
                break;
        }

        result.style.animation = `resultMoveUp 1s forwards`;
        result.style.top = `50%`;
    }, 1000)
}
}


setTimeout(() => {title.style.animation = `blink 1s`;}, 1000)
setTimeout(main, 2000);