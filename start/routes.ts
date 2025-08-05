import Route from '@ioc:Adonis/Core/Route'

Route.post('/user/new', 'UsuarioSimples.criar')
Route.get('/user/:id', 'UsuarioSimples.mostrar')
Route.put('/user/update/:id', 'UsuarioSimples.atualizar')
Route.delete('/user/delete/:id', 'UsuarioSimples.deletar')
Route.post('/user/validate', async ({ request, response }) => {
  const ValidadorDeUsuario = (await import('App/Validators/Validador')).default
  const validator = new ValidadorDeUsuario()

  try {
    await request.validate(validator)
    return response.status(200).json({ message: 'Validação bem-sucedida' })
  } catch (error) {
    return response.status(400).json(error.messages)
  }
})
