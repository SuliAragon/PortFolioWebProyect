const dialog = document.querySelector('dialog')
document.querySelector('#bio').onclick = () => dialog.showModal()
dialog.querySelector('button').onclick = () => dialog.close()
const filters = document.querySelectorAll('[data-filter]')
const views = document.querySelectorAll('.views button')
function update(sector, list) {
  filters.forEach(button => button.setAttribute('aria-pressed',button.dataset.filter===sector))
  document.querySelectorAll('.card').forEach(card => {
    card.hidden = sector!=='Todos' && sector!==card.dataset.sector
  })
  document.querySelector('#projects').classList.toggle('list',list)
  views.forEach((button,i) => button.setAttribute('aria-pressed',Boolean(i)===list))
  history.replaceState({sector,list},'')
}
filters.forEach(button => button.onclick = () => update(button.dataset.filter,history.state.list))
views.forEach((button,i) => button.onclick = () => update(history.state.sector,Boolean(i)))
update(history.state?.sector || 'Todos',history.state?.list || false)
