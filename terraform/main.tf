terraform {
  required_providers {
    azurerm = {
      source  = "hashicorp/azurerm"
      version = "~>3.70.0"
    }
  }
}

provider "azurerm" {
  features {}
  skip_provider_registration = true
}

# Resource Group
resource "azurerm_resource_group" "rg" {
  name     = "designer-costume-rg"
  location = "CentralUS"
}

# Container App Environment (Free Tier Compatible)
resource "azurerm_container_app_environment" "env" {
  name                = "designer-env"
  location            = azurerm_resource_group.rg.location
  resource_group_name = azurerm_resource_group.rg.name
}

# Backend Container App
resource "azurerm_container_app" "backend" {
  name                         = "designer-backend"
  container_app_environment_id = azurerm_container_app_environment.env.id
  resource_group_name          = azurerm_resource_group.rg.name
  revision_mode                = "Single"

  template {
    container {
      name   = "backend"
      image = "<dockerhub_username>/designer-costume-backend:latest"
      cpu    = 0.5
      memory = "1Gi"

      env {
        name  = "BACKEND_URL"
        value = "https://designer-backend.livelygrass-20ba0d76.centralus.azurecontainerapps.io"
      }

      env {
        name  = "FRONTEND_URL"
        value = "https://designer-frontend.livelygrass-20ba0d76.centralus.azurecontainerapps.io"
      }
    }
  }

  ingress {
    external_enabled = true
    target_port      = 5000

    traffic_weight {
      latest_revision = true
      percentage      = 100
    }
  }
}

# Frontend Container App
resource "azurerm_container_app" "frontend" {
  name                         = "designer-frontend"
  container_app_environment_id = azurerm_container_app_environment.env.id
  resource_group_name          = azurerm_resource_group.rg.name
  revision_mode                = "Single"

  template {
    container {
      name   = "frontend"
      image = "<dockerhub_username></dockerhub_username>/designer-costume-frontend:latest"
      cpu    = 0.5
      memory = "1Gi"

      env {
        name  = "VITE_API_BASE_URL"
        value = "https://designer-backend.livelygrass-20ba0d76.centralus.azurecontainerapps.io"
      }
    }
  }

  ingress {
    external_enabled = true
    target_port      = 80

    traffic_weight {
      latest_revision = true
      percentage      = 100
    }
  }
}
