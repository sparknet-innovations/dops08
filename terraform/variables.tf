variable "rg_name" {
  default = "designer-costume-rg"
}

variable "location" {
  default = "centralus" # free-tier friendly region
}

variable "acr_name" {
  description = "Globally unique Azure Container Registry name"
  type        = string
  default     = "vanshp17acrdesigner"
}

variable "name_prefix" {
  default = "designer"
}

variable "admin_user" {
  default = "azureuser"
}
