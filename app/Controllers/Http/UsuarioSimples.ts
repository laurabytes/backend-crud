import type { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'
import User from 'App/Models/User'

export default class UsuarioSimples {
  public async criar({ request, response }: HttpContextContract) {
    const data = request.only(['nome', 'email', 'senha'])

    try {
      const user = await User.create(data)
      return response.status(201).json(user)
    } catch (error) {
      return response.status(400).json({ message: 'erro ao criar usuario' })
    }
  }

  public async mostrar({ params, response }: HttpContextContract) {
    try {
      const user = await User.find(params.id)
      if (!user) {
        return response.status(404).json({ message: 'usuario não encontrado' })
      }
      return response.json(user)
    } catch {
      return response.status(500).json({ message: 'erro no servidor' })
    }
  }

  public async atualizar({ params, request, response }: HttpContextContract) {
    try {
      const user = await User.find(params.id)
      if (!user) {
        return response.status(404).json({ message: 'usuario não encontrado' })
      }
      const data = request.only(['nome', 'email'])
      user.merge(data)
      await user.save()
      return response.json(user)
    } catch {
      return response.status(500).json({ message: 'erro no servidor' })
    }
  }

  public async deletar({ params, response }: HttpContextContract) {
    try {
      const user = await User.find(params.id)
      if (!user) {
        return response.status(404).json({ message: 'usuario não encontrado' })
      }
      await user.delete()
      return response.json({ message: 'usuario deletado com sucesso' })
    } catch {
      return response.status(500).json({ message: 'erro no servidor' })
    }
  }
}
