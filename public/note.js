
let form = document.getElementById("form");
let button = document.getElementById("button");
const div = document.getElementsByClassName("user_use");
const serach_button = document.getElementById("button_serach");
const ser = document.getElementsByClassName("serach");
const del_button = document.getElementById("del");
const id_amu = document.getElementById("id_amu");
form.addEventListener("submit", (e) =>{
    e.preventDefault();

    let user_data = {
        type: document.getElementById("type").value,
        amount: document.getElementById("amount").value,
        time: document.getElementById("time").value,
        text: document.getElementById("text").value
    }

    console.log(`类型，金额，时间，备注`)

    handleNewExpense(user_data);
});

async function handleNewExpense(user_data){
    console.log('提出用户数据',user_data);
try{
    const res = await fetch("/api/expenses",{
        method:'post',
        headers:{
            'Content-Type':'application/json'
        },
        body: JSON.stringify(user_data)
    });

    if(!res.ok){
        throw new Error("服务器无回应");
    }

        const result = await res.json();
        console.log('响应成功',result);
}
catch (error){
    console.error('发送失败',error);
}
}

button.addEventListener("click",req_data);

async function req_data (){
    try{
        const req = await fetch("/api/expenses");
        const json_spring = await req.text();
        const jc = JSON.parse(json_spring);//or can use req.json
        div[0].innerHTML = "";
        const p = document.createElement('p');
        p.textContent = (`吃饭占比${jc.data.eat.toFixed(1)}%,购物占比${jc.data.shop.toFixed(1)}%,休闲占比${jc.data.amu.toFixed(1)}%,其他占比${jc.data.other.toFixed(1)}%`);
        div[0].appendChild(p);
        p.classList.add('user_p');
    }
    catch(e){
        console.error("无法接受，服务器问题",e);
    }
}

document.getElementById("time").addEventListener("input",(e) =>{
    if (e.target.value.length > 16){
        e.target.value = e.target.value.slice(0,16);
    }
});

serach_button.addEventListener("click",req_data_ser);
async function req_data_ser () {
    try{
        const req = await fetch('/api/expenses/serach');
        const json_change = await req.json();
        console.log(json_change);
        ser[0].innerHTML = "";
        const ul = document.createElement('ul');
        div[0].appendChild(ul);
        json_change.data.map(({id,amount,text,time,type},index) =>{
            const li = document.createElement('li');
            li.textContent = `id:${id},金额:${amount},备注:${text},时间:${time},类型:${type}`;
            ul.appendChild(li);
        })
    }
    catch(e){
        console.error("无法接收，格式或输出问题",e);
    }
}

del_button.addEventListener("click",req_data_del);
async function req_data_del () {
    try{
        const id_rel = id_amu.value;
        const req = await fetch('/api/expenses/del',{
            method:'delete',
            headers:{
            'Content-Type':'application/json'
            },
            body: JSON.stringify({id: id_rel})
        });
        alert(`删除成功${req}`);
    }
    catch(e){
        alert(`无法删除，请重试`);
    }
}