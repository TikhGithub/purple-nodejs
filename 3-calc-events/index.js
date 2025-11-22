const process = require('process')
const EventEmitter = require('events')
const addOperation = require('./add')
const multiplyOperation = require('./multiply')

const ADD_OPERATION_NAME = 'add'
const MULTIPLY_OPERATION_NAME = 'multiply'

const [firstArg, secondArg, operation] = process.argv.slice(2)

if (!firstArg || !secondArg || !operation) {
	throw Error('Не переданы все аргументы')
}

const firstNumber = Number(firstArg)
const secondNumber = Number(secondArg)

const eventEmitter = new EventEmitter()

eventEmitter.on(ADD_OPERATION_NAME, addOperation)
eventEmitter.on(MULTIPLY_OPERATION_NAME, multiplyOperation)

switch (operation) {
	case 'add':
		eventEmitter.emit(ADD_OPERATION_NAME, firstNumber, secondNumber)
		break
	case 'multiply':
		eventEmitter.emit(MULTIPLY_OPERATION_NAME, firstNumber, secondNumber)
		break
	default:
		console.log('передана не известная операция')
}
