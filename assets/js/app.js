let square
const container = document.querySelector('.container')
const app = document.querySelector('#game')
const score = document.querySelectorAll('.score')

let game = {
  size: 4,
  cells: [],
  score: 0,
  bestScore: 0,
}

function createArrayCells() {
  container.style.width = `${game.size * 110 + 10}px`
  for (let x = 0; x < game.size; x++) {
    for (let y = 0; y < game.size; y++) {
      game.cells.push({ row: x, col: y, value: null })
    }
  }
}

function createSquares() {
  game.cells.forEach((cell, i) => {
    cell.number = i
    const item = document.createElement('div')
    item.classList.add('square')
    app.append(item)

    const itemIn = document.createElement('div')
    item.append(itemIn)
  })

  square = document.querySelectorAll('.square')
}

function getRandomArrayElement(array) {
  return array[Math.floor(Math.random() * array.length)]
}

function setRandomValue() {
  const emptyCells = game.cells.filter((cell) => cell.value === null)
  const randomCell = getRandomArrayElement(emptyCells)

  if (emptyCells.length && randomCell) {
    randomCell.value = Math.random() > 0.8 ? 4 : 2
    square[randomCell.number].firstChild.textContent = randomCell.value
    square[randomCell.number].firstChild.classList.add(`rank-${randomCell.value}`)
  }
}

createArrayCells()
createSquares()
setRandomValue()
setRandomValue()

score[0].lastChild.textContent = `${game.score}`
score[1].lastChild.textContent = `${game.bestScore}`
