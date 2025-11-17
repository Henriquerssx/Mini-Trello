const columns = document.querySelectorAll('.column')
const addButtons = document.querySelectorAll('.add-btn')
let draggedCard = null

addButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const text = prompt('Digite um título do card:')
    if (text) {
      const card = document.createElement('div')
      card.classList.add('card')
      card.textContent = text
      makeDraggable(card)
      btn.parentNode.insertBefore(card, btn)
    }
  })
})

function makeDraggable(card) {
  card.addEventListener('dragstart', dragStart)
  card.addEventListener('dragend', dragEnd)
  card.setAttribute('draggable', 'true')
}

function dragStart(e) {
  draggedCard = this
  setTimeout(() => (this.style.display = 'none'), 0)
}

function dragEnd(e) {
  this.style.display = 'block'
  draggedCard = null
}

columns.forEach(col => {
  col.addEventListener('dragover', dragOver)
  col.addEventListener('dragenter', dragEnter)
  col.addEventListener('dragleave', dragLeave)
  col.addEventListener('drop', drop)
})

function dragOver(e) {
  e.preventDefault()
}

function dragEnter(e) {
  e.preventDefault()
  this.classList.add('highlight') 
}

function dragLeave(e) {
  this.classList.remove('highlight')
}

function drop(e) {
  this.classList.remove('highlight')
  const addBtn = this.querySelector('.add-btn')
  this.insertBefore(draggedCard, addBtn)
}
