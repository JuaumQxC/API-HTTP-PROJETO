import http from 'node:http'

const porta = 3000

const tarefas = [
    {id: 1, titulo: "lavar louça(apenas se for mulher)"},
    {id: 2, titulo: "comprar notebook lenovo LOQ"}
]

const server = http.createServer((reqisicao, resposta) => {
    resposta.setHeader('Content-type', 'application/json; charset-utf-8')

    if (reqisicao.method == 'GET' && reqisicao.url == '/tarefas') {
        resposta.statuscode = 200
        resposta.end(JSON.stringify(tarefas))
    }else if (reqisicao.method == 'POST' && reqisicao.url == '/tarefa') {
        let body = ''

        reqisicao.on('data', (chunk) => {
            body += chunk.toString()
        })

        reqisicao.on('end', () => {
            try{
                const novaTarefa = JSON.parse(body)
                // JSON.parse transforma strings em JSON.
                // JSON.stringify transforma JSON em strings. 

                if (novaTarefa.titulo) {
                    resposta.statuscode = 400
                    resposta.end(JSON.stringify({error: 'o campo "titulo" é obrigatório.'}))
                }

                const tarefaCriada = {
                    id: tarefas.length + 1,
                    titulo: novaTarefa.titulo
                }

                tarefas.push(tarefaCriada)
                // 201 é quando algum recurso é criado.
                resposta.statuscode = 201
                resposta.end(JSON.stringify(tarefaCriada))
                
            } catch(error) {
                resposta.statuscode = 400
                resposta.end(JSON.stringify({error: 'Formato JSON inválido!'}))
            }
        })
    }else{
        resposta.statuscode = 404
        resposta.end(JSON.stringify({error: 'Página não encontrado.'}))
    }
});
// if else aninhado  

server.listen(porta, () => {
    console.log(`servidor funcionando na porta ${porta}`)
})



