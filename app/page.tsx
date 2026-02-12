import Card from "./Card/card";


function calDesconto(valor: number, desconto: number) {
  return valor - desconto;
}

export default function Home() {
  return (
    <main>
      <div>
      </div>
      <div className="flex justify-between text-sm">
        <Card
          nome_produto={"Mouse"}
          valor={60.09}
          desconto={10.0}
          disponivel={"NÃO"}
          funcao={calDesconto}
        />
        <Card
          nome_produto={"Teclado"}
          valor={100.09}
          desconto={50}
          disponivel={"SIM"}
          funcao={calDesconto}
        />
        <Card
          nome_produto={"CPU"}
          valor={500.09}
          desconto={20}
          disponivel={"SIM"}
          funcao={calDesconto}
        />
      </div>
    </main>
  );
}