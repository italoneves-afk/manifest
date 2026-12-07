const username = "italoneves-afk";
const projectGrid = document.querySelector("#project-grid");
const loadStatus = document.querySelector("#load-status");

document.querySelector("#year").textContent = new Date().getFullYear();

function createProjectCard(repo) {
  const card = document.createElement("article");
  card.className = "project-card";

  const topline = document.createElement("div");
  topline.className = "project-topline";
  const type = document.createElement("span");
  type.textContent = "REPOSITÓRIO";
  const updated = document.createElement("span");
  updated.textContent = new Intl.DateTimeFormat("pt-BR", {
    month: "short",
    year: "numeric",
  }).format(new Date(repo.updated_at));
  topline.append(type, updated);

  const title = document.createElement("h3");
  title.textContent = repo.name;

  const description = document.createElement("p");
  description.textContent = repo.description || "Atividade e estudos de programação.";

  const footer = document.createElement("div");
  footer.className = "project-footer";
  if (repo.language) {
    const language = document.createElement("span");
    language.className = "topic";
    language.textContent = repo.language;
    footer.append(language);
  } else {
    const topic = document.createElement("span");
    topic.className = "topic";
    topic.textContent = "GitHub";
    footer.append(topic);
  }

  const link = document.createElement("a");
  link.className = "repo-link";
  link.href = repo.html_url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = "Ver código ↗";
  footer.append(link);

  card.append(topline, title, description, footer);
  return card;
}

async function loadProjects() {
  try {
    const response = await fetch(
      `https://api.github.com/users/${username}/repos?type=owner&per_page=100&sort=updated`,
      { headers: { Accept: "application/vnd.github+json" } },
    );
    if (!response.ok) {
      throw new Error(`O GitHub respondeu com status ${response.status}.`);
    }

    const repositories = await response.json();
    const projects = repositories.filter(
      (repo) => !repo.fork && !repo.archived && repo.name !== "manifest",
    );

    if (projects.length === 0) {
      loadStatus.textContent = "Nenhuma atividade pública encontrada no momento.";
      return;
    }

    projectGrid.replaceChildren(...projects.map(createProjectCard));
    loadStatus.textContent = `${projects.length} repositórios públicos encontrados.`;
  } catch (error) {
    loadStatus.classList.add("error");
    loadStatus.textContent =
      "Não foi possível carregar as atividades do GitHub. Acesse o perfil para ver os repositórios.";
    console.error("Falha ao carregar os repositórios públicos do GitHub:", error);
  }
}

loadProjects();
