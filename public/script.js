function $(s){
    return document.querySelector(s)
}

var STAT = ['new', 'preparing', 'ready', 'delivered'];

var LABEL = {
    new: 'New',
    preparing: 'Preparing',
    ready: 'Ready for pickup',
    delivered: 'Delivered'
};

// var db = null, orders = [], first = true, soundOn = false;

var orders = [
    { id: 4, school: 'Palm Grove Academy', contact: 'Mr. Ortiz', phone: '555-0104',
      headcount: 80, date: '2026-12-03', time: '11:00',
      items: '80 taco plates', notes: '',
      status: 'delivered', assignee: 'Jordan' }
];

function show(v) {
    document.querySelectorAll('.view').forEach(function (e){
        e.classList.toggle('on', e.id===v);
    });
    document.querySelectorAll('.tabs button').forEach(function (b){
        b.classList.toggle('on', b.dataset.v===v);
    });
    window.scrollTo(0,0);
}

document.querySelectorAll('[data-v]').forEach(function (b){
    b.onclick = function (){
        show(b.dataset.v);
    }
});

document.querySelectorAll('[data-go]').forEach(function (b){
    b.onclick = function(){
        show(b.dataset.go)
    }
});

try {
    $('#me').value = localStorage.getItem('me') || ''
} catch(e){}

$('#me').onchange = function (e) {
    try{localStorage.setItem('me', e.target.value)}
    catch(_){}
};

// function beep(){
//     try{
//         var c = new(window.AudioContext || window.webkitAudioContext)(),
//         o = c.createOscillator(), 
//         g = c.createGain();
//         o.connect(g);
//         g.connect(c.destination);
//         o.frequency.value = 880;
//         g.gain.value = .15;
//         o.start();
//         o.stop(c.currentTime+ .35)
//     } catch(e){}
// }

$('#notification').onclick = async function () {
    // soundOn = true; 
    // beep ();
    
    try {if ('Notification' in window) await Notification.requestPermission()
    } catch(e){}
    $('#notification').textContent = 'Alerts on';
};

function newAlert(o) {
    var a = $('#alert');
    a.textContent = 'New order: ' + o.school + ' . ' + o.headcount + ' people. ' + o.date + ' ' + o.time;
    a.classList.add('show');

    // if (soundOn === true) {
    //     beep();
    // }

    try {
        if ('Notification' in window && Notification.permission === 'granted')new Notification('New school catering order', {
            body: o.school + ' - ' + o.headcount + ' people'
        })
    } catch(e) {}
}

function render() {
    var hide = $('#hideDone').checked;
    var list = orders
        .filter(function(o) { return !hide || o.status !== 'delivered' })
        .sort(function(a,b) { return (a.date + a.time).localeCompare(b.date + b.time) });
    var box = $('#list');
    box.textContent = '';

    $('#empty').hidden = list.length > 0;

    var n = orders.filter(function(o){
        return o.status === 'new'
    }).length;

    $('#count').hidden = !n;

    $('#count').textContent = n;

    list.forEach(function(o) {
        var c = document.createElement('div');
        c.className = 'card order';

        var t = document.createElement('div');
        var h = document.createElement('h3');
        h.textContent = o.school;

        var m = document.createElement('div');
        m.className = 'meta'; // same
        m.textContent = o.date + ' at ' + o.time + ' . ' + o.headcount + ' people . ' + o.contact + ' ' + o.phone;
        t.append(h, m);

        var p = document.createElement('span');
        p.className = 'pill s- ' + o.status; 
        p.textContent = LABEL[o.status] || o.status;

        var top = document.createElement('div');
        top.className = 'top';
        top.append(t,p);

        var it = document.createElement('div');
        it.textContent = o.items;

        c.append(top, it);
        if (o.notes) {
            var nn = document.createElement('div');
            nn.className = 'meta'
            nn.textContent = 'Notes: ' + o.notes;
            c.append(nn)
        }

        var ac = document.createElement('div');
        ac.className = 'acts';

        if (o.assignee) {
            var as = document.createElement('span');
            as.className = 'meta';
            as.textContent = 'Pickup: ' + o.assignee;
            ac.append(as)
        }

        var i = STAT.indexOf(o.status);
        if (i < STAT.length -1) {
            var b = document.createElement('button');
            b.className = 'btn';
            b.textContent = 'Mark ' + LABEL[STAT[i + 1]].toLowerCase();
            b.onclick = function() {
                upd(o.id, {status: STAT[i + 1]})
            };
            ac.append(b);
        }

        var cl = document.createElement('button');
        cl.className = 'btn alt';
        cl.textContent = o.assignee ? 'Reassign to me' : "I'll pick this up";
        cl.onclick = function() {
            var me = $('#me').value.trim();
            if (!me) {
                $('#me').focus();
                return
            }
            upd(o.id, {assignee: me})
        };
        ac.append(cl);
        c.append(ac);
        box.append(c);
    });
}

$('#hideDone').onchange = render;

async function upd(id, d) {
    orders.forEach(function(o) {
        if (o.id === id) Object.assign(o, d);
    });
    render();
}

$('#f').onsubmit = async function(e) {
    e.preventDefault();
    
    var msg = $('#msg');

    var d = Object.fromEntries(new FormData(e.target));
    d.id = Date.now();
    d.status = 'new'; 
    d.createdAt = Date.now();
    d.assignee = '';

    orders.push(d);
    e.target.reset();
    msg.textContent = 'Thank you! Your request was sent.';
    newAlert(d);
    render();
}

render();

