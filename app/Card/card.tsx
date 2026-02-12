

interface produt_Pros {
  nome_produto: string;
  valor: number;
  desconto: number;
  disponivel: string;
  funcao: (valor: number, desconto: number) => number;
}

export default function produtos(props: produt_Pros) {
  return (
    <main className="flex justify-center p-4">
      <div className="flex flex-col  justify-center  bg-amber-950 text-white border-2 border-blue-500 w-45 h-32 p-2 ">
        <div>Produto: {props.nome_produto}</div>
        <div>Preço: R$ {props.valor}</div>
        <div>Desconto: R$ {props.desconto}</div>
        <div>Disponível: {props.disponivel}</div>
        <div>Valor Venda: R$ {props.funcao(props.valor, props.desconto)}</div>
      </div>
    </main>
  );
}
