//uhh ar vici eseni rogor unda davwero anu codit to ise da hereeee
//1 order in : 1,5,4,3,2
//2 order of : 1,5,3,2,4


// 3
function sleep(ms) {
	return new Promise(resolve => setTimeout(resolve, ms));
}

// 4
async function randomUntilMatch(target) {
	let interval;
	await new Promise(resolve => {
		interval = setInterval(() => {
			const num = Math.floor(Math.random() * 20) + 1;
			console.log(num);
			if (num === target) {
				clearInterval(interval);
				resolve();
			}
		}, 1000);
	});
}

// 5
async function countdown(num, ms) {
	for (let i = num; i >= 0; i--) {
		console.log(i);
		if (i > 0) await sleep(ms);
	}
}
