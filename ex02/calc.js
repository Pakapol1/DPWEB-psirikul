function isPositiveInteger(str) {
	return /^\d+$/.test(str.trim());
}

document.getElementById('calcForm').addEventListener('submit', function (e) {
	e.preventDefault();

	const leftStr = document.getElementById('leftNum').value;
	const rightStr = document.getElementById('rightNum').value;
	const op = document.getElementById('operator').value;

	if (!isPositiveInteger(leftStr) || !isPositiveInteger(rightStr)) {
		alert('Error :(');
		console.log('Error :(');
		return;
	}

	const left = parseInt(leftStr.trim(), 10);
	const right = parseInt(rightStr.trim(), 10);

	if ((op === '/' || op === '%') && right === 0) {
		alert("It's over 9000!");
		console.log("It's over 9000!");
		return;
	}

	let result;
	switch (op) {
		case '+':
			result = left + right;
			break;
		case '-':
			result = left - right;
			break;
		case '*':
			result = left * right;
			break;
		case '/':
			result = left / right;
			break;
		case '%':
			result = left % right;
			break;
	}

	alert(result);
	console.log(result);
});
