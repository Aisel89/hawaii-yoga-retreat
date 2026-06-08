resource "aws_ecs_cluster" "main" {
  name = "hawaii-retreat-cluster"

  tags = {
    Name = "hawaii-retreat-cluster"
  }
}

resource "aws_ecs_task_definition" "app_task" {
  family                   = "hawaii-retreat-task"
  requires_compatibilities = ["FARGATE"]
  network_mode             = "awsvpc"
  cpu                      = "256"
  memory                   = "512"
  execution_role_arn       = aws_iam_role.ecs_task_execution_role.arn

  container_definitions = jsonencode([
    {
      name      = "hawaii-retreat-container"
      image     = "${aws_ecr_repository.app_repo.repository_url}:latest"
      essential = true

      portMappings = [
        {
          containerPort = 80
          hostPort      = 80
          protocol      = "tcp"
        }
      ]
    }
  ])

  tags = {
    Name = "hawaii-retreat-task"
  }
}

resource "aws_ecs_service" "app_service" {
  name            = "hawaii-retreat-service"
  cluster         = aws_ecs_cluster.main.id
  task_definition = aws_ecs_task_definition.app_task.arn
  desired_count   = 1
  launch_type     = "FARGATE"

  network_configuration {
    subnets          = [aws_subnet.public_1.id, aws_subnet.public_2.id]
    security_groups  = [aws_security_group.ecs_sg.id]
    assign_public_ip = true
  }

  load_balancer {
    target_group_arn = aws_lb_target_group.app_tg.arn
    container_name   = "hawaii-retreat-container"
    container_port   = 80
  }

  depends_on = [aws_lb_listener.http_listener]

  tags = {
    Name = "hawaii-retreat-service"
  }
}
