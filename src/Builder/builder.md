
## Builder Pattern

O **Builder Pattern** é um padrão de design criacional que permite a construção de objetos complexos passo a passo. 
Ele separa a construção de um objeto da sua representação, permitindo que o mesmo processo de construção possa criar 
diferentes representações.

### Vantagens do Builder Pattern
Extrai a construção de um objeto ou criação do do codigo fora do `construtor`, permitindo que a construção seja feita de forma mais flexível e controlada. *Movendo a lógica de construção para uma classe* separada chamada **Builder**.


### Exemplo de Implementação

```typescript
var car = new CarBuilder()
    .setModel('Fusca')
    .setColor('Azul')
    .setYear(1970)
    .build();

```