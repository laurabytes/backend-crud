import { rules, schema } from '@ioc:Adonis/Core/Validator'

export default class ValidadorDeUsuario {
  public schema = schema.create({
    nome: schema.string({}, [
      rules.required(),
    ]),
    email: schema.string({}, [
      rules.required(),
      rules.email(),
      rules.unique({ table: 'users', column: 'email' }),
    ]),
    senha: schema.string({}, [
      rules.required(),
      rules.minLength(8),
    ]),
  })

  public messages = {
    'name.required': 'o nome é obrigatorio',
    'email.required': 'o email é obrigatório',
    'email.email': 'por favor, informe um email valido',
    'email.unique': 'esse email já está cadastrado',
    'senha.required': 'a senha é obrigatória',
    'senha.minLength': 'a senha deve ter pelo menos 8 caracteres',
  }
}
