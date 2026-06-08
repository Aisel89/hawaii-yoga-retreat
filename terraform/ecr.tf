resource "aws_ecr_repository" "app_repo" {
  name = "hawaii-retreat-tf"

  image_scanning_configuration {
    scan_on_push = true
  }

  tags = {
    Name = "hawaii-retreat-tf"
  }
}
