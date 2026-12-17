mod db;
mod models;
mod routes;

use axum::{
    Router,
    routing::{get, post},
};
use sqlx::SqlitePool;
use std::net::SocketAddr;
use tower_http::cors::CorsLayer;

use crate::models::todo::{CreateTodo, Todo, UpdateTodo};
use routes::todos::{create_todo, delete_todo, list_todos, update_todo};

#[tokio::main]
async fn main() {
    tracing_subscriber::fmt::init();

    let pool: SqlitePool = db::create_pool()
        .await
        .expect("Failed to connect to database");

    let app = Router::new()
        .route("/api/todos", get(list_todos).post(create_todo))
        .route(
            "/api/todos/{id}",
            axum::routing::patch(update_todo).delete(delete_todo),
        )
        .with_state(pool)
        .layer(CorsLayer::permissive());

    let address = SocketAddr::from(([127, 0, 0, 1], 3000));

    let listener = tokio::net::TcpListener::bind(address).await.unwrap();

    tracing::info!("Listening on {}", address);

    axum::serve(listener, app).await.unwrap();
}
