const noticiasIniciales = [
{
    titulo: "Argentina Campeón del Mundo",
    descripcion: "La selección argentina ganó el Mundial de Qatar 2022 ante Francia en los penales.",
    imagen: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400&h=250&fit=crop",
    categoria: "Deportes"
},
{
    titulo: "La inteligencia artificial revoluciona el mercado",
    descripcion: "ChatGPT y otras herramientas de IA están transformando la forma en que trabajamos.",
    imagen: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=400&h=250&fit=crop",
    categoria: "Tecnología"
},
{
    titulo: "El dólar blue sigue en alza",
    descripcion: "La cotización del dólar informal superó nuevos máximos en el mercado argentino.",
    imagen: "https://images.unsplash.com/photo-1580519542036-c47de6196ba5?w=400&h=250&fit=crop",
    categoria: "Economía"
},
{
    titulo: "River y Boca definen el Superclásico",
    descripcion: "El clásico más esperado del fútbol argentino se jugará este fin de semana en el Monumental.",
    imagen: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400&h=250&fit=crop",
    categoria: "Deportes"
},
{
    titulo: "El Congreso debate la nueva ley de educación",
    descripcion: "Diputados y senadores discuten los puntos clave de la reforma educativa propuesta.",
    imagen: "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=400&h=250&fit=crop",
    categoria: "Política"
},
{
    titulo: "Conflicto en Medio Oriente: últimas noticias",
    descripcion: "La situación internacional se agrava mientras la comunidad mundial busca una salida diplomática.",
    imagen: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=400&h=250&fit=crop",
    categoria: "Internacional"
}
];

function inicializarNoticias(){

    if(!localStorage.getItem("noticias")){
        localStorage.setItem(
            "noticias",
            JSON.stringify(noticiasIniciales)
        );
    }

    completarCategorias();

}

// Las noticias guardadas antes de este cambio no tienen categoría
function completarCategorias(){

    const noticias = obtenerNoticias();

    noticias.forEach(noticia => {

        if(!noticia.categoria){
            const original = noticiasIniciales.find(
                inicial => inicial.titulo === noticia.titulo
            );
            noticia.categoria = original ? original.categoria : "General";
        }

    });

    guardarNoticias(noticias);

}

function obtenerNoticias(){
    return JSON.parse(
        localStorage.getItem("noticias")
    );
}

function guardarNoticias(noticias){
    localStorage.setItem(
        "noticias",
        JSON.stringify(noticias)
    );
}
