const process = require('process')
const addOperation = require('./add')
const multiplyOperation = require('./multiply')

const [firstArg, secondArg, operation] = process.argv.slice(2)

if (!firstArg || !secondArg || !operation) {
	throw Error('Не переданы все аргументы')
}

const firstNumber = Number(firstArg)
const secondNumber = Number(secondArg)

switch (operation) {
	case 'add':
		console.log(addOperation(firstNumber, secondNumber))
		break
	case 'multiply':
		console.log(multiplyOperation(firstNumber, secondNumber))
		break
	default:
		console.log('передана не известная операция')
}
